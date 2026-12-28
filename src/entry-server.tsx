import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import { App } from './App'

export { renderHead, routes } from './lib/seo'
export { site } from './content/site'

export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode><StaticRouter location={url}><App /></StaticRouter></StrictMode>,
    // Keep the whole page inline. By default React moves large sections into hidden blocks revealed by script.
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )
  return new Response(prelude as unknown as BodyInit).text()
}
