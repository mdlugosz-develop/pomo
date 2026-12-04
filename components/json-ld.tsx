// Renders structured data as a plain <script> tag so it is part of the
// server HTML. next/script would inject it in the browser after load,
// which crawlers may never see.
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
