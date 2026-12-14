"use client"

import { Toaster as SonnerToaster, type ToasterProps } from "sonner"

function Toaster(props: ToasterProps) {
  return (
    <SonnerToaster
      className="toaster group"
      position="top-right"
      offset={{ top: 88, right: 24, bottom: 24, left: 24 }}
      mobileOffset={{ top: 80, right: 16, bottom: 16, left: 16 }}
      toastOptions={{
        classNames: {
          toast:
            "group toast font-sans group-[.toaster]:rounded-xl group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          title: "group-[.toast]:text-sm group-[.toast]:font-semibold",
          description: "group-[.toast]:text-[13px] group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
          closeButton:
            "group-[.toast]:border-border group-[.toast]:bg-popover group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
