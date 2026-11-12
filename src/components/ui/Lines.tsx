import { Fragment, type ReactNode } from 'react';

/**
 * Renders ['a', 'b'] as `a <br/>b`, keeping the space the original has before each break.
 * `brClassName` lets the breaks show only at some sizes, e.g. 'hidden md:block'.
 */
export function Lines({ lines, brClassName }: { lines: ReactNode[]; brClassName?: string }) {
  return lines.map((line, i) => (
    <Fragment key={i}>
      {line}
      {i < lines.length - 1 && (
        <>
          {' '}
          <br className={brClassName} />
        </>
      )}
    </Fragment>
  ));
}
