import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import {
  extractA3CookieFromFCResponse,
  fetchYahooFC,
  getYahooCrumbWithA3Cookie,
} from "./yahoo-finance";

describe("fetchYahooFC", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("returns null when fc.yahoo.com fetch throws", async () => {
    // The next time fetch is called, reject it with the error, calls after will return to undef.
    vi.mocked(fetch).mockRejectedValueOnce(new Error("Network error"));
    expect(await fetchYahooFC()).toBeNull();
  });

  test("returns the response when a fetch succeeds", async () => {
    const mockResponse = { ok: true } as Response;
    vi.mocked(fetch).mockResolvedValueOnce(mockResponse);
    expect(await fetchYahooFC()).toBe(mockResponse);
  });
});

describe("extractA3CookieFromFCResponse", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("returns null when Set-Cookie headers are empty", async () => {
    const mockResponse: Partial<Response> = {
      status: 200,
      headers: new Headers(),
    };

    vi.mocked(fetch).mockResolvedValueOnce(mockResponse as Response);
    expect(await extractA3CookieFromFCResponse()).toBeNull();
  });

  test("returns null when no cookie starts with 'A3'", async () => {
    const mockResponse: Partial<Response> = {
      status: 200,
      headers: new Headers({
        "Access-Control-Allow-Origin": "*",
        Connection: "keep-alive",
        "Content-Encoding": "gzip",
        "Content-Type": "text/html; charset=utf-8",
      }),
    };

    vi.mocked(fetch).mockResolvedValueOnce(mockResponse as Response);
    expect(await extractA3CookieFromFCResponse()).toBeNull();
  });

  test("returns only the key=value portion", async () => {
    const mockResponse: Partial<Response> = {
      status: 200,
      headers: new Headers({
        "Set-Cookie":
          "A3=test_cookie; expires=Mon, 17-Jul-2017 16:06:00 GMT; Max-Age=31449600; Path=/; secure",
      }),
    };

    vi.mocked(fetch).mockResolvedValueOnce(mockResponse as Response);
    expect(await extractA3CookieFromFCResponse()).toBe("A3=test_cookie");
  });

  test("returns the A3 cookie from all received", async () => {
    const mockResponse: Partial<Response> = {
      status: 200,
      headers: new Headers({
        "Access-Control-Allow-Origin": "*",
        Connection: "keep-alive",
        "Content-Encoding": "gzip",
        "Content-Type": "text/html; charset=utf-8",
        "Set-Cookie":
          "A3=test_cookie; expires=Mon, 17-Jul-2017 16:06:00 GMT; Max-Age=31449600; Path=/; secure",
      }),
    };

    vi.mocked(fetch).mockResolvedValueOnce(mockResponse as Response);
    expect(await extractA3CookieFromFCResponse()).toBe("A3=test_cookie");
  });
});

describe("getYahooCrumbWithA3Cookie", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("returns null when the crumb request response is not ok", async () => {
    vi.mocked(fetch).mockResolvedValueOnce({ status: 427 } as Response);
    expect(await getYahooCrumbWithA3Cookie()).toBeNull();
  });

  test("returns null when the crumb is greater than 50 chars", async () => {
    vi.mock("./yahoo-finance", async (importOriginal) => ({
      ...(await importOriginal()),
      fetchYahooFC: vi.fn(),
      extractA3CookieFromFCResponse: vi.fn(),
    }));
  });
});
