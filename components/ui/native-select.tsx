"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "cn"
import { CheckIcon, ChevronDownIcon } from "lucide-react"

type NativeSelectOptionProps = React.ComponentProps<"option"> & {
  value: string
  disabled?: boolean
  children: React.ReactNode
}

type NativeSelectOptGroupProps = React.ComponentProps<"optgroup"> & {
  label: string
  children: React.ReactNode
}

type NativeSelectProps = Omit<
  React.ComponentProps<"select">,
  "size" | "onChange" | "value" | "defaultValue"
> & {
  size?: "sm" | "default"
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onChange?: (event: { target: { value: string } }) => void
}

function NativeSelectOption({ children }: NativeSelectOptionProps) {
  return <>{children}</>
}
NativeSelectOption.displayName = "NativeSelectOption"

function NativeSelectOptGroup({ children }: NativeSelectOptGroupProps) {
  return <>{children}</>
}
NativeSelectOptGroup.displayName = "NativeSelectOptGroup"

function extractOptions(children: React.ReactNode): Array<{
  type: "option" | "group"
  label?: string
  value?: string
  disabled?: boolean
  content?: React.ReactNode
  items?: Array<{ value: string; disabled?: boolean; content: React.ReactNode }>
}> {
  const result: Array<{
    type: "option" | "group"
    label?: string
    value?: string
    disabled?: boolean
    content?: React.ReactNode
    items?: Array<{ value: string; disabled?: boolean; content: React.ReactNode }>
  }> = []

  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return

    if (child.type === NativeSelectOption || child.type === "option") {
      const props = child.props as NativeSelectOptionProps
      result.push({
        type: "option",
        value: String(props.value ?? ""),
        disabled: props.disabled,
        content: props.children,
      })
    } else if (child.type === NativeSelectOptGroup || child.type === "optgroup") {
      const props = child.props as NativeSelectOptGroupProps
      const groupItems: Array<{
        value: string
        disabled?: boolean
        content: React.ReactNode
      }> = []
      React.Children.forEach(props.children, (subChild) => {
        if (!React.isValidElement(subChild)) return
        const subProps = subChild.props as NativeSelectOptionProps
        groupItems.push({
          value: String(subProps.value ?? ""),
          disabled: subProps.disabled,
          content: subProps.children,
        })
      })
      result.push({
        type: "group",
        label: props.label,
        items: groupItems,
      })
    }
  })

  return result
}

function NativeSelect({
  className,
  size = "default",
  value,
  defaultValue,
  disabled,
  onValueChange,
  onChange,
  children,
  "aria-invalid": ariaInvalid,
}: NativeSelectProps) {
  const parsed = React.useMemo(() => extractOptions(children), [children])

  const labelMap = React.useMemo(() => {
    const map = new Map<string, React.ReactNode>()
    for (const entry of parsed) {
      if (entry.type === "option" && entry.value !== undefined) {
        map.set(entry.value, entry.content)
      } else if (entry.type === "group" && entry.items) {
        for (const item of entry.items) {
          map.set(item.value, item.content)
        }
      }
    }
    return map
  }, [parsed])

  return (
    <SelectPrimitive.Root
      value={value}
      defaultValue={defaultValue}
      disabled={disabled}
      onValueChange={(nextValue) => {
        const str = String(nextValue ?? "")
        onValueChange?.(str)
        onChange?.({ target: { value: str } })
      }}
    >
      <SelectPrimitive.Trigger
        data-slot="native-select"
        data-size={size}
        aria-invalid={ariaInvalid}
        className={cn(
          "flex w-fit cursor-pointer items-center justify-between gap-2 rounded-(--input-radius) border border-input bg-card py-1 pr-2.5 pl-3 text-sm whitespace-nowrap shadow-(--shadow-xs) transition-[border-color,box-shadow,background-color] duration-(--duration-fast) ease-(--ease-out-expo) outline-none select-none hover:border-(--token-border-strong) focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted/70 disabled:opacity-60 disabled:shadow-none aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-(--input-height) data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] dark:bg-input/30 dark:hover:bg-input/50",
          className
        )}
      >
        <SelectPrimitive.Value className="flex flex-1 truncate text-left">
          {(val) => labelMap.get(String(val ?? "")) ?? "请选择"}
        </SelectPrimitive.Value>
        <ChevronDownIcon className="pointer-events-none size-4 shrink-0 text-primary" />
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner
          side="bottom"
          sideOffset={6}
          align="start"
          alignItemWithTrigger={false}
          className="isolate z-50"
        >
          <SelectPrimitive.Popup className="relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-2xl border border-white bg-popover p-1.5 text-popover-foreground shadow-(--shadow-md) ring-1 ring-border/75 duration-(--duration-fast) ease-(--ease-out-expo) data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 dark:border-border">
            <SelectPrimitive.List className="flex flex-col gap-0.5">
              {parsed.map((entry, idx) => {
                if (entry.type === "option" && entry.value !== undefined) {
                  return (
                    <SelectPrimitive.Item
                      key={entry.value}
                      value={entry.value}
                      disabled={entry.disabled}
                      className="relative flex w-full cursor-pointer items-center gap-1.5 rounded-lg py-1.5 pr-8 pl-2.5 text-sm outline-hidden select-none transition-colors duration-(--duration-fast) hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50"
                    >
                      <SelectPrimitive.ItemText className="flex-1 truncate">
                        {entry.content}
                      </SelectPrimitive.ItemText>
                      <SelectPrimitive.ItemIndicator className="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
                        <CheckIcon className="size-4 text-primary" />
                      </SelectPrimitive.ItemIndicator>
                    </SelectPrimitive.Item>
                  )
                }

                if (entry.type === "group" && entry.items) {
                  return (
                    <SelectPrimitive.Group key={entry.label ?? idx} className="p-1">
                      {entry.label && (
                        <SelectPrimitive.GroupLabel className="px-2 py-1 text-xs text-muted-foreground">
                          {entry.label}
                        </SelectPrimitive.GroupLabel>
                      )}
                      {entry.items.map((item) => (
                        <SelectPrimitive.Item
                          key={item.value}
                          value={item.value}
                          disabled={item.disabled}
                          className="relative flex w-full cursor-pointer items-center gap-1.5 rounded-lg py-1.5 pr-8 pl-2.5 text-sm outline-hidden select-none transition-colors duration-(--duration-fast) hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50"
                        >
                          <SelectPrimitive.ItemText className="flex-1 truncate">
                            {item.content}
                          </SelectPrimitive.ItemText>
                          <SelectPrimitive.ItemIndicator className="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
                            <CheckIcon className="size-4 text-primary" />
                          </SelectPrimitive.ItemIndicator>
                        </SelectPrimitive.Item>
                      ))}
                    </SelectPrimitive.Group>
                  )
                }

                return null
              })}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
