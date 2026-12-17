export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/cabinetpullmatch-chat";

export const OPEN_CHAT_EVENT = "cpm-open-chat";
export const STACK_UPDATE_EVENT = "cpm-stack-update";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}
