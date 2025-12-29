import { PostResponse } from "@/app/lib/posts";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

export function PostCard({ userId, id, title, body }: PostResponse) {
  return (
    <>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{body}</CardDescription>
          <CardFooter className="text-sm text-muted-foreground justify-end mt-2">
            {id}/100
          </CardFooter>
        </CardHeader>
      </Card>
    </>
  );
}
