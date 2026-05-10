/**
 * Twitter card image — same visual as the Open Graph image.
 * `runtime`/`size`/`contentType` must be declared inline (Next.js
 * cannot statically resolve re-exports of these route-segment fields).
 */
export const runtime = 'edge'
export const alt =
  'Jakir Hussain — Senior Full-Stack & AI Platform Engineer | Multi-Agent Systems · LangChain · LangGraph · RAG'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export { default } from './opengraph-image'
