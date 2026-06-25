export default async function Page({
  params,
  searchParams,
}: {
  params: { slug: string[] };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const path = await params;
  const search = await searchParams;

  if (search.page && parseInt(search.page as string, 10) > 1000) {
    throw new Error("Simulated error for testing error handling");
  }

  if (!path.slug) {
    return (
      <>
        <h1>BLOG PAGE</h1>
        <p>no slug</p>
        <div>searchParams: {JSON.stringify(search)}</div>
      </>
    );
  } else {
    return (
      <>
        <h1>BLOG PAGE</h1>
        <p>slug: {path.slug}</p>
        <div>searchParams: {JSON.stringify(search)}</div>
      </>
    );
  }
}
