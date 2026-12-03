import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import { CaretDown } from '@phosphor-icons/react';
import { createContext, useContext, type ReactNode } from 'react';

import type { NoStyleProps } from '../../lib/types';

const HeadingLevelContext = createContext<2 | 3 | 4 | 5>(3);

export interface AccordionProps extends NoStyleProps {
  /**
   * Lets several items stay open at once. Otherwise opening one closes the others.
   * @default false
   */
  multiple?: boolean;
  /** The values of the open items, when controlled. Pass an empty array for all closed. */
  value?: string[];
  /** The values of the items open on first render, when uncontrolled. */
  defaultValue?: string[];
  /** Called with the values of all open items when one opens or closes. */
  onValueChange?: (value: string[]) => void;
  /**
   * Stops every item from opening or closing; say why nearby when the reason is not obvious.
   * @default false
   */
  disabled?: boolean;
  /**
   * Document level of the item titles, one under the surrounding heading.
   * @default 3
   */
  headingLevel?: 2 | 3 | 4 | 5;
  /** `AccordionItem` elements. */
  children: ReactNode;
}

/** A stack of sections whose content people open one at a time, or several at once. */
export function Accordion({
  multiple = false,
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  headingLevel = 3,
  children,
}: AccordionProps) {
  return (
    <BaseAccordion.Root
      className="ns-accordion"
      multiple={multiple}
      value={value}
      defaultValue={defaultValue}
      disabled={disabled}
      onValueChange={onValueChange ? (next) => onValueChange(next as string[]) : undefined}
    >
      <HeadingLevelContext.Provider value={headingLevel}>{children}</HeadingLevelContext.Provider>
    </BaseAccordion.Root>
  );
}

export interface AccordionItemProps {
  /** Identifies the item in `value`. */
  value: string;
  /** The section's name: one to five words. It is the button that opens the panel. */
  title: ReactNode;
  /** Context under the title that helps people decide whether to open it. */
  description?: ReactNode;
  /**
   * Stops this item from opening or closing.
   * @default false
   */
  disabled?: boolean;
  /** The panel content, shown when the item is open. */
  children: ReactNode;
}

/** One section of an `Accordion`. */
export function AccordionItem({
  value,
  title,
  description,
  disabled = false,
  children,
}: AccordionItemProps) {
  const Heading = `h${useContext(HeadingLevelContext)}` as 'h3';
  return (
    <BaseAccordion.Item className="ns-accordion-item" value={value} disabled={disabled}>
      <BaseAccordion.Header className="ns-accordion-header" render={<Heading />}>
        <BaseAccordion.Trigger className="ns-accordion-trigger ns-focus-ring">
          <span className="ns-accordion-heading">
            <span className="ns-accordion-title">{title}</span>
            {description ? <span className="ns-accordion-description">{description}</span> : null}
          </span>
          <span className="ns-accordion-chevron" aria-hidden="true">
            <CaretDown weight="bold" />
          </span>
        </BaseAccordion.Trigger>
      </BaseAccordion.Header>
      <BaseAccordion.Panel className="ns-accordion-panel">
        <div className="ns-accordion-content">{children}</div>
      </BaseAccordion.Panel>
    </BaseAccordion.Item>
  );
}
