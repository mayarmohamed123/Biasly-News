export type ImageStyle = "architecture" | "justice" | "climate";

export type Story = {
  slug: string;
  category: string;
  date: string;
  title: string;
  description: string;
  imageStyle: ImageStyle;
  metrics: [string, string, string];
};
