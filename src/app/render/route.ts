import {NextRequest, NextResponse} from "next/server";
import {getCloudflareContext} from "@opennextjs/cloudflare";
import puppeteer from "@cloudflare/puppeteer";

export const POST = async (request: NextRequest) => {
  const {env} = getCloudflareContext();

  const browser = await puppeteer.launch(env.BROWSER);
  const page = await browser.newPage();
  await page.goto("https://example.com");
  await page.close();
  await browser.disconnect();

  return NextResponse.json({success: true});
};
