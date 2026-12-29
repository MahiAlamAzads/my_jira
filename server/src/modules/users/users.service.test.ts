/**
What to cover across getUsers and findAllUsers
    Service (getUsers):
        Defaults: no filters → [null, null, 50, 0]
        Trimming whitespace: "  alice  " → "alice", "   " → null
        Valid bounds: limit: 100, offset: 20 passed through as-is
        Invalid bounds: limit: 0, limit: 101, limit: NaN, offset: -1, floats → fall back to 50 / 0
    Controller (findAllUsers):
        Valid query strings (?name=alice&limit=10&offset=5)
        Repeated query params (?name=a&name=b) → ignored (undefined), no crash
        Non-numeric limit/offset (?limit=jhg777) → doesn't crash, falls back safely
        Empty result array → returns 200 with data: []
 */

import { describe, it, expect, vi, afterEach } from "vitest";
import { pool } from "../../db.js";
import { getUsers } from "./users.service.js";

describe("getUsers", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("uses defaults when called with no args", async () => {
    const spy = vi
      .spyOn(pool, "query")
      .mockResolvedValue({ rows: [] } as never);

    await getUsers();

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0]?.[1]).toEqual([null, null, 50, 0]);
  });

  it("falls back to safe defaults for invalid limit/offset", async () => {
    const spy = vi
      .spyOn(pool, "query")
      .mockResolvedValue({ rows: [] } as never);

    await getUsers({ name: "  alice  ", limit: 500, offset: -5 });

    expect(spy.mock.calls[0]?.[1]).toEqual(["alice", null, 50, 0]);
  });
});
