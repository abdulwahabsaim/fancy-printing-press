"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { ChevronRight, X } from "lucide-react";
import type { Service } from "@/lib/data";
import { SIZES } from "@/lib/sizes";
import { pickProduct } from "./quote";

type Props = { service: Service | null; onClose: () => void };

export default function ServiceSheet({ service, onClose }: Props) {
  const quote = (title: string) => {
    onClose();
    requestAnimationFrame(() => pickProduct(title));
  };

  return (
    <Dialog.Root open={!!service} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed inset-x-0 bottom-0 top-8 z-50 mx-auto flex max-w-[60rem] flex-col overflow-hidden rounded-t-tile bg-page shadow-sheet dark:bg-grey duration-500 data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom md:bottom-auto md:top-[8vh] md:max-h-[84vh] md:rounded-tile">
          {service && (
            <>
              <Dialog.Close
                aria-label="Close"
                className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-pill bg-grey text-ink transition-colors hover:bg-grey-2"
              >
                <X className="h-5 w-5" />
              </Dialog.Close>
              <div className="overflow-y-auto overscroll-contain px-6 pb-10 pt-12 md:px-12 md:pt-14">
                <Dialog.Title className="headline pr-12 text-[clamp(2rem,4vw,3rem)] text-ink">
                  {service.title}
                </Dialog.Title>
                <Dialog.Description className="mt-4 max-w-[40rem] text-[1.125rem] leading-snug text-sub">
                  {service.longDescription}
                </Dialog.Description>

                <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {service.subServices.map((sub) => (
                    <li key={sub.title} className="group flex flex-col">
                      <div className="zoom relative aspect-[4/3] overflow-hidden rounded-card bg-grey">
                        <Image src={sub.image} alt={sub.title} fill sizes={SIZES.option} className="object-cover" />
                      </div>
                      <h3 className="mt-4 text-[1.1875rem] font-semibold leading-tight text-ink">{sub.title}</h3>
                      <p className="mt-1.5 flex-1 text-[0.9375rem] leading-snug text-sub">{sub.description}</p>
                      <button type="button" onClick={() => quote(sub.title)} className="link mt-1 self-start">
                        Get a quote
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
