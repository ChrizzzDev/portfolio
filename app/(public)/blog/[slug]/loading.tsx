import { Loader2 } from "lucide-react"

export default function BlogLoading() {
  return (
    <div className="z-9999 w-full min-h-screen -mt-24 flex items-center justify-center dark:bg-black bg-white">
        <Loader2 className="animate-spin dark:text-white text-black" />
    </div>
  );
}
