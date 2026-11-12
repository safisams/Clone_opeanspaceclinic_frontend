/** Base URL of the CMS image bucket the original site serves its photos from. */
export const CMS_ASSETS = 'https://pub-27d042c88a3340cd81208deccdf9c0f4.r2.dev/tenants/00000000-0000-0000-0000-000000000000/folders';

/**
 * Makes a CMS file URL safe to use in src/href. File names contain spaces and odd
 * unicode (e.g. U+202F) that break Next's preload headers. Already-encoded URLs are left alone.
 */
export function encodeAssetUrl(url: string) {
  return /%[0-9A-F]{2}/i.test(url) ? url : encodeURI(url);
}
