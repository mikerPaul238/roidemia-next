import { MDXRemoteSerializeResult } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import rehypeHighlight from 'rehype-highlight';
import remarkMdx from 'remark-mdx';
import rehypeSlug from 'rehype-slug';

const getSerialize = async ({
    mdValue,
}: {
    mdValue: string;
}): Promise<MDXRemoteSerializeResult<Record<string, unknown>, Record<string, unknown>>> => {
    const mdxSource = await serialize(mdValue.replace(/\\n/g, '\\'), {
        mdxOptions: {
            rehypePlugins: [rehypeHighlight as any, remarkMdx, rehypeSlug],
            development: process.env.NODE_ENV === 'development',
        },
    });

    return {
        compiledSource: mdxSource.compiledSource,
        frontmatter: {},
        scope: {},
    };
};

export default getSerialize;
