"use client";

import { useLayoutEffect } from "react";

import { direct } from "./direct";

/** Sets the screens of the first page in motion for as long as that page is open. */
export default function Director() {
    useLayoutEffect(direct, []);
    return null;
}
