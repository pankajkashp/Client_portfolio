"use client";

import { createContext, useContext } from "react";

export const PortalOpen = createContext(false);

export const usePortalOpen = () => useContext(PortalOpen);
