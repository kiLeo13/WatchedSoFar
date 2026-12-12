import React, { useState, forwardRef } from 'react'

import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import clsx from 'clsx'

import { FiChevronDown, FiCheck } from 'react-icons/fi'

import styles from './FloatingDropdown.module.css'

export type SelectOption = {
  value: string
  label: string
  icon?: React.ReactNode
}

export type FloatingDropdownProps = {
  options: SelectOption[]
  value?: string
  onChange: (value: string) => void
  placeholder?: string
  disabled?: boolean
  name?: string
  id?: string
  invalid?: boolean
  onBlur?: () => void
  customTrigger?: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  align?: 'start' | 'center' | 'end'
  side?: 'top' | 'right' | 'bottom' | 'left'
  sideOffset?: number
  emptyMessage?: string
}

export const FloatingDropdown = forwardRef<HTMLButtonElement, FloatingDropdownProps>(
  (
    {
      options,
      value,
      onChange,
      placeholder,
      disabled = false,
      invalid = false,
      customTrigger,
      open,
      onOpenChange,
      align = 'start',
      side,
      sideOffset = 5,
      emptyMessage,
      ...props
    },
    ref
  ) => {
    const [internalOpen, setInternalOpen] = useState(false)

    const isOpen = open !== undefined ? open : internalOpen
    const selectedOption = options.find((opt) => opt.value === value)

    const handleOpenChange = (newOpen: boolean) => {
      setInternalOpen(newOpen)
      onOpenChange?.(newOpen)
    }

    const handleSelect = (selectedValue: string) => {
      onChange(selectedValue)
      handleOpenChange(false)
    }

    return (
      <DropdownMenu.Root open={isOpen} onOpenChange={handleOpenChange}>
        <DropdownMenu.Trigger asChild disabled={disabled}>
          {customTrigger ? (
            customTrigger
          ) : (
            <button
              ref={ref}
              className={clsx(styles.trigger, invalid && styles.invalid)}
              type="button"
              {...props}
            >
              <div className={styles.valueWrapper}>
                {selectedOption ? (
                  <>
                    {selectedOption.icon && (
                      <span className={styles.itemIcon}>{selectedOption.icon}</span>
                    )}
                    <span>{selectedOption.label}</span>
                  </>
                ) : (
                  <span className={styles.placeholder}>{placeholder || ''}</span>
                )}
              </div>
              <FiChevronDown className={styles.chevron} />
            </button>
          )}
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            className={styles.content}
            side={side}
            sideOffset={sideOffset}
            align={align}
            onCloseAutoFocus={(e) => e.preventDefault()}
          >
            <div className={styles.viewport}>
              {options.length > 0 ? (
                options.map((option) => (
                  <DropdownMenu.Item
                    key={option.value}
                    className={styles.item}
                    onSelect={() => handleSelect(option.value)}
                  >
                    <div className={styles.itemLeft}>
                      {option.icon && <span className={styles.itemIcon}>{option.icon}</span>}
                      <span>{option.label}</span>
                    </div>
                    {value === option.value && <FiCheck className={styles.checkIcon} />}
                  </DropdownMenu.Item>
                ))
              ) : (
                <div className={styles.noResults}>{emptyMessage || 'Sem resultados'}</div>
              )}
            </div>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    )
  }
)

FloatingDropdown.displayName = 'FloatingDropdown'
