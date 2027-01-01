export interface Release { assets: { name: string, download_count: number, browser_download_url: string }[] }

// An app's releases on GitHub, newest first.
export async function getReleases(repo: string): Promise<Release[]> {
  const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`)
  if (!response.ok) throw new Error(`${response.url}: ${response.status}`)
  return response.json()
}
