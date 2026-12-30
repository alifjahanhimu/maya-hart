import { BLOG_POSTS, type BlogPost } from '../data/landingData';

interface InsightsSectionProps {
  onSelectPost: (post: BlogPost) => void;
}

export function InsightsSection({ onSelectPost }: InsightsSectionProps) {
  return (
    <section
      id="insights"
      className="mx-auto w-full max-w-[1280px] px-[16px] xl:px-0"
      style={{ marginTop: 70 }}
      data-node-id="127:1273"
    >
      <div className="flex flex-col items-start gap-[32px]">
        <h2
          className="font-display w-full text-[28px] font-normal capitalize leading-[1.2] text-white sm:text-[32px]"
          data-node-id="123:1234"
        >
          Latest Insights From Care Guide
        </h2>

        <div
          className="grid w-full grid-cols-1 gap-[16px] md:grid-cols-3"
          data-node-id="127:1272"
        >
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="group flex w-full flex-col items-start gap-[12px]"
            >
              <div className="relative h-[300px] w-full overflow-hidden rounded-[12px] bg-[#d9d9d9]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="size-full rounded-[12px] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex w-full flex-col items-start gap-[16px]">
                <div className="flex items-center gap-[8px]">
                  <span className="font-mono-body text-[14px] leading-[1.5] text-[#cfcfcf]">
                    {post.date}
                  </span>
                  <span className="h-[17px] w-px bg-white/30" aria-hidden />
                  <span className="font-mono-body text-[14px] leading-[1.5] text-[#cfcfcf]">
                    {post.readTime}
                  </span>
                </div>

                <h3 className="font-mono-body min-h-[42px] text-[16px] font-medium leading-[1.3] text-white">
                  {post.title}
                </h3>

                <button
                  type="button"
                  onClick={() => onSelectPost(post)}
                  className="font-mono-body flex h-[36px] cursor-pointer items-center justify-center rounded-[100px] border border-[#cfcfcf] px-[20px] py-[8px] text-[16px] font-semibold leading-[1.2] text-[#cfcfcf] transition-colors hover:border-[#ff933d] hover:bg-[#ff933d] hover:text-[#191919] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff933d]"
                >
                  Read More
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
