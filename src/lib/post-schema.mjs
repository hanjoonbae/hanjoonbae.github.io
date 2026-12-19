// 글 frontmatter의 단일 스키마.
// content.config.ts(빌드)와 scripts/local-post-writer-plugin.mjs(글 작성 API)가 함께 쓴다.
import { z } from 'astro/zod';

export const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});
