'use client';

import { createPost } from '@/actions/posts';
import Form from 'next/form';
import { useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const initialState = { success: false, error: undefined };

export default function NewPostPage() {
  const [state, action] = useFormState(createPost, initialState);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [content, setContent] = useState('');

  const { pending } = useFormStatus();

  return (
    <div className="min-h-screen text-white">
      <Form action={action} className="h-full">
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0f0f10]/80 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div>
              <h1 className="text-sm font-medium text-white/60">
                New Post
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                name="intent"
                value="draft"
                type="submit"
                className="
                rounded-xl
                border border-white/10
                px-4 py-2
                text-sm
                text-white/70
                transition
                hover:bg-white/5
              "
              >
                {pending ? "Saving..." : "Save Draft"}
              </button>

              <button
                name="intent"
                value="publish"
                type="submit"
                className="
                rounded-xl
                bg-white
                px-4 py-2
                text-sm
                font-medium
                text-black
                transition
                hover:opacity-90
              "
              >
                {pending ? "Publishing..." : "Publish"}
              </button>
            </div>
          </div>
        </header>

        {/* Layout */}
        <div className="grid min-h-[calc(100vh-73px)] grid-cols-1 lg:grid-cols-2">

          {/* Editor */}
          <section className="border-r border-white/10">
            <div className="mx-auto flex h-full max-w-3xl flex-col px-6 py-10">

              {/* Inputs */}
              <div className="space-y-6">

                <input
                  name="title"
                  type="text"
                  placeholder="Post title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="
                  w-full bg-transparent
                  text-5xl font-semibold tracking-tight
                  outline-none
                  placeholder:text-white/20
                  form-input
                "
                />

                <textarea
                  name="description"
                  placeholder="Short description..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="
                  w-full resize-none bg-transparent
                  text-lg leading-8 text-white/70
                  outline-none
                  placeholder:text-white/20
                  form-textarea
                "
                  rows={3}
                />

                <input
                  name="cover_image"
                  type="text"
                  placeholder="Cover image URL..."
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="
                  w-full rounded-2xl border border-white/10
                  bg-white/3
                  px-4 py-3
                  text-sm outline-none
                  placeholder:text-white/20
                  form-input
                "
                />

              </div>

              {/* Divider */}
              <div className="my-10 h-px bg-white/10" />

              {/* Markdown */}
              <textarea
                placeholder="Start writing..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="
                min-h-125
                flex-1 resize-none
                bg-transparent
                font-mono text-sm
                leading-7
                text-white/90
                outline-none
                placeholder:text-white/20
              "
              />
            </div>
            
            {/* Success / Error message */}
            {state.success && (
              <div className="absolute inset-0 bg-green-500/10 text-green-300 flex items-center justify-center">
                Post created successfully!
              </div>
            )}
            {state.error && (
              <div className="absolute inset-0 bg-red-500/10 text-red-300 flex items-center justify-center">
                Error creating post: {state.error}
              </div>
            )}
          </section>

          {/* Preview */}
          <section className="overflow-y-auto">
            <div className="mx-auto max-w-3xl px-6 py-10">

              {/* Cover */}
              {coverImage && (
                <div className="mb-10 overflow-hidden rounded-3xl">
                  <img
                    src={coverImage}
                    alt=""
                    className="aspect-video w-full object-cover"
                  />
                </div>
              )}

              {/* Title */}
              {title && (
                <h1 className="text-5xl font-semibold tracking-tight">
                  {title}
                </h1>
              )}

              {/* Description */}
              {description && (
                <p className="mt-6 text-lg leading-8 text-white/70">
                  {description}
                </p>
              )}

              {/* Divider */}
              <div className="my-10 h-px bg-white/10" />

              {/* Markdown Preview */}
              <article
                className="
                prose prose-invert
                prose-headings:tracking-tight
                prose-p:text-white/80
                prose-strong:text-white
                prose-code:text-white
                prose-pre:border
                prose-pre:border-white/10
                prose-pre:bg-white/3
                max-w-none
              "
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {content || 'Start writing to preview your post...'}
                </ReactMarkdown>
              </article>
            </div>
          </section>
        </div>
      </Form>
    </div>
  );
}