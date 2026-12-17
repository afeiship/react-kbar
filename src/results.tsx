import React from 'react';
import { KBarResults, useMatches } from 'kbar';
import type { ActionId, ActionImpl } from 'kbar';

const CLASS_NAME = 'react-kbar';

type ResultItemProps = {
  action: ActionImpl;
  active: boolean;
  currentRootActionId: ActionId;
};

const ResultItem = React.forwardRef<HTMLDivElement, ResultItemProps>(
  ({ action, active, currentRootActionId }, ref) => {
    const ancestors = React.useMemo(() => {
      if (!currentRootActionId) return action.ancestors;
      const index = action.ancestors.findIndex((ancestor) => ancestor.id === currentRootActionId);
      // +1 去掉 currentRootAction 本身：在 "Set theme" 父级下只显示 "Dark"
      return action.ancestors.slice(index + 1);
    }, [action.ancestors, currentRootActionId]);

    return (
      <div ref={ref} className={`${CLASS_NAME}__hot-results${active ? ' active' : ''}`}>
        <div>
          {action.icon && action.icon}
          <div>
            <div>
              {ancestors.length > 0 &&
                ancestors.map((ancestor) => (
                  <React.Fragment key={ancestor.id}>
                    <span
                      style={{
                        opacity: 0.5,
                        marginRight: 8,
                      }}
                    >
                      {ancestor.name}
                    </span>
                    <span
                      style={{
                        marginRight: 8,
                      }}
                    >
                      &rsaquo;
                    </span>
                  </React.Fragment>
                ))}
              <span>{action.name}</span>
            </div>
            {action.subtitle && <span style={{ fontSize: 12 }}>{action.subtitle}</span>}
          </div>
        </div>
        {action.shortcut?.length ? (
          <div aria-hidden className={`${CLASS_NAME}__shortcut`}>
            {action.shortcut.map((sc) => (
              <kbd className={`${CLASS_NAME}__kbd`} key={sc}>
                {sc}
              </kbd>
            ))}
          </div>
        ) : null}
      </div>
    );
  },
);
ResultItem.displayName = 'ResultItem';

export default function Results() {
  const { results, rootActionId } = useMatches();
  return (
    <KBarResults
      items={results}
      onRender={({ item, active }) => {
        if (typeof item === 'string') {
          return <div className={`${CLASS_NAME}__group-name`}>{item}</div>;
        }
        return (
          <ResultItem action={item} active={active} currentRootActionId={rootActionId as string} />
        );
      }}
    />
  );
}
