import { PUBLIC_URLS } from "@shared/config/constants";
import { HttpResponse, http } from "msw";

export const handlers = [
  http.get(PUBLIC_URLS.example, () => {
    return HttpResponse.json({ status: 200, message: "Example GET response" }, { status: 200 });
  }),
  http.post(PUBLIC_URLS.example, () => {
    return HttpResponse.json({ status: 201, message: "Example POST response" }, { status: 201 });
  }),
];
