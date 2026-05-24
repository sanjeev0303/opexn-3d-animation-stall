import { Button } from "@/components/ui/button"
import Link from "next/link"

const page = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center gap-8 bg-black">
        <Link href={"/entry"}>
        <Button size={"lg"} variant={"default"} className="bg-white text-black hover:bg-white/70 ">
            Visit Exhibition
        </Button>
        </Link>
    </div>
  )
}

export default page
