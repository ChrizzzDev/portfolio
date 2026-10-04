"use server";

import { requireSession } from "@/lib/auth/session";
import {
  S3Client,
  PutObjectCommand,
  ListObjectsV2Command,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { revalidatePath } from "next/cache";
import { v4 as uuidv4 } from "uuid";

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const allowedFolders = new Set(["covers", "embedded"]);
const allowedImageTypes = new Set([
  "image/avif",
  "image/gif",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const s3Client = new S3Client({
  region: "auto",
  endpoint: process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

export interface MediaFile {
  key: string;
  name: string;
  url: string;
  size: number;
  lastModified: Date;
}

export interface GroupMedia {
  covers: MediaFile[];
  embedded: MediaFile[];
  others: MediaFile[];
}

export async function getGroupedMediaLibrary() {
  try {
    await requireSession();

    const command = new ListObjectsV2Command({
      Bucket: process.env.R2_BUCKET_NAME,
      MaxKeys: 500,
    });

    const response = await s3Client.send(command);
    const domain =
      process.env.R2_PUBLIC_DOMAIN || process.env.NEXT_PUBLIC_R2_PUBLIC_DOMAIN;

    const covers: MediaFile[] = [];
    const embedded: MediaFile[] = [];
    const others: MediaFile[] = [];

    if (response.Contents) {
      for (const item of response.Contents) {
        if (!item.Key) continue;

        const fileData: MediaFile = {
          key: item.Key,
          name: item.Key.split("/").pop() || item.Key,
          url: `${domain}/${item.Key}`,
          size: item.Size || 0,
          lastModified: item.LastModified
            ? new Date(item.LastModified)
            : new Date(),
        };

        if (item.Key.startsWith("covers/")) {
          covers.push(fileData);
        } else if (item.Key.startsWith("embedded/")) {
          embedded.push(fileData);
        } else {
          others.push(fileData);
        }
      }
    }

    const sortByDate = (a: MediaFile, b: MediaFile) =>
      b.lastModified.getTime() - a.lastModified.getTime();

    return {
      success: true,
      data: {
        covers: covers.sort(sortByDate),
        embedded: embedded.sort(sortByDate),
        others: others.sort(sortByDate),
      },
    };
  } catch (error) {
    console.error("R2 Catalog Synchronizer Crash:", error);
    return { success: false, error: "Failed to fetch cloud assets" };
  }
}

export async function refreshMediaCatalog() {
  await requireSession();
  revalidatePath("/admin/media");
}

export async function getPresignedUploadUrl(
  folderName: string,
  fileName: string,
  fileType: string,
  fileSize: number,
) {
  try {
    await requireSession();

    if (!allowedFolders.has(folderName)) {
      return { success: false, error: "Upload folder is not allowed" };
    }

    if (!allowedImageTypes.has(fileType)) {
      return { success: false, error: "Only supported image files may be uploaded" };
    }

    if (!Number.isSafeInteger(fileSize) || fileSize <= 0 || fileSize > MAX_UPLOAD_BYTES) {
      return { success: false, error: "Image size must be between 1 byte and 10 MB" };
    }

    if (!fileName.trim()) {
      return { success: false, error: "A file name is required" };
    }

    const uniqueId = uuidv4();
    const sanitizedName = fileName.replace(/[^a-zA-Z0-9.-]/g, "_");
    const key = `${folderName}/${uniqueId}-${sanitizedName}`;

    const command = new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME,
      Key: key,
      ContentType: fileType,
    });

    const signedUrl = await getSignedUrl(s3Client, command, { expiresIn: 60 });

    const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_DOMAIN}/${key}`;

    return { success: true, signedUrl, publicUrl };
  } catch (error) {
    console.error("R2 Presigned URL Generation Error:", error);
    return {
      success: false,
      error: "Failed to allocate secure storage handshake.",
    };
  }
}

export async function deleteMediaFromR2(fileKey: string) {
  try {
    await requireSession();

    if (!fileKey) {
      return { success: false, error: "Missing tracking locator key" };
    }

    const command = new DeleteObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME,
      Key: fileKey,
    });

    await s3Client.send(command);

    revalidatePath("/admin/media");

    return { success: true };
  } catch (error) {
    console.error("R2 Object Deletion Crash:", error);
    return { success: false, error: "Failed to purge object from R2 cluster" };
  }
}
