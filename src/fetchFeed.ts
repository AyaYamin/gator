import { XMLParser } from "fast-xml-parser";

export async function fetchFeed(feedURL: string) {

  const response = await fetch(feedURL, {
    headers: {
      "User-Agent": "gator",
    }
  });
  if (!response.ok) {
    throw new Error("fetch feed failed !");
  }

  const xml = await response.text();

  const xml_parser = new XMLParser({
    processEntities: false
  })

  const to_js_data = xml_parser.parse(xml);

  if (!to_js_data.rss) {
    throw new Error("missing RSS element");
  }

  if (!to_js_data.rss.channel) {
    throw new Error("channel not found");
  }

  if (!to_js_data.rss.channel.title ||
    !to_js_data.rss.channel.link ||
    !to_js_data.rss.channel.description
  ) {
    throw new Error("Missing metadata channel");
  }

  const { title, link, description } = to_js_data.rss.channel;
  const items = Array.isArray(to_js_data.rss.channel.item)
    ? to_js_data.rss.channel.item
    : to_js_data.rss.channel.item
      ? [to_js_data.rss.channel.item]
      : [];


  const feedItems = items.filter((item: any) =>
    item.title &&
    item.link &&
    item.description &&
    item.pubDate
  ).map((item: any) => ({
    title: item.title,
    link: item.link,
    description: item.description,
    publishedAt: item.pubDate
      ? new Date(item.pubDate)
      : null,
  }));

  return {
    title: to_js_data.rss.channel.title,
    link: to_js_data.rss.channel.link,
    description: to_js_data.rss.channel.description,
    items: feedItems,
  };
}