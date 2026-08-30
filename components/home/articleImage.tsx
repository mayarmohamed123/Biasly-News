import type { ImageStyle } from "./types";

type ArticleImageProps = { style: ImageStyle };

export function ArticleImage({ style }: ArticleImageProps) {
  if (style === "architecture")
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[1.42] overflow-hidden bg-[linear-gradient(135deg,#f2f0eb_0_28%,#4d4b49_28%_48%,#e3e0d9_48%_100%)]">
        <span className="absolute top-[19%] right-[53%] bottom-0 left-[8%] block -skew-y-[27deg] bg-[repeating-linear-gradient(90deg,#171717_0_7px,#eee_7px_11px)]" />
        <span className="absolute top-[15%] right-[10%] bottom-[5%] left-[46%] block -skew-y-[23deg] border-l-[16px] border-r-[10px] border-l-[#1f1f1f] border-r-[#e1ded7]" />
        <span className="absolute right-[5%] bottom-[8%] block h-[11%] w-[66%] -skew-y-[24deg] bg-[#77736f]" />
        <span className="absolute inset-0 block bg-[linear-gradient(90deg,transparent_0_31%,rgb(255_255_255_/_17%)_31%_32%,transparent_32%_52%,rgb(0_0_0_/_14%)_52%_53%,transparent_53%)]" />
      </div>
    );
  if (style === "justice")
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[1.42] overflow-hidden bg-[linear-gradient(145deg,#b3a896_0_26%,#e6dfd4_26%_72%,#b2a58f_72%)]">
        <span className="absolute bottom-[9%] left-[24%] block h-[21%] w-[51%] bg-[repeating-linear-gradient(#a48762_0_4px,#e7ded0_4px_8px)] shadow-[5px_-7px_0_#d1c2ad,10px_-14px_0_#b5a084]" />
        <span className="absolute top-[22%] left-[48%] block h-[40%] w-[2px] bg-[#39322a]" />
        <span className="absolute top-[32%] left-[32%] block h-[2px] w-[38%] bg-[#39322a] shadow-[-20px_9px_0_-1px_#39322a,20px_9px_0_-1px_#39322a]" />
        <span className="absolute top-[36%] left-[31%] block h-[24%] w-[40%] rounded-b-[50%] border-b-2 border-[#39322a]" />
      </div>
    );
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[1.42] overflow-hidden bg-[#dbd8cf]">
      <span className="absolute top-[-23%] left-[50%] block h-[150%] w-px rotate-[43deg] bg-[#454441] opacity-55" />
      <span className="absolute top-[-23%] left-[25%] block h-[150%] w-px -rotate-[28deg] bg-[#454441] opacity-55" />
      <span className="absolute top-[-23%] left-[75%] block h-[150%] w-px -rotate-[54deg] bg-[#454441] opacity-55" />
      <span className="absolute top-[-23%] left-[8%] block h-[150%] w-px rotate-[78deg] bg-[#454441] opacity-55" />
      <span className="absolute top-[18%] left-[-12%] block h-[31%] w-[110%] rotate-[27deg] rounded-[49%_51%_43%_57%] border border-[#2c2b2a] opacity-75" />
      <span className="absolute bottom-[16%] left-[11%] block h-[32%] w-[94%] -rotate-[34deg] rounded-[49%_51%_43%_57%] border border-[#2c2b2a] opacity-75" />
    </div>
  );
}
