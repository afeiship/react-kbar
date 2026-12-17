import type { ReactNode } from 'react';
import {
  KBarAnimator,
  KBarPortal,
  KBarPositioner,
  KBarProvider,
  KBarSearch,
} from 'kbar';
import type { Action, KBarOptions } from 'kbar';
import Results from './results';

export interface ReactKbarProps {
  /**
   * 命令面板挂载后页面上的内容（通常是触发按钮或整个应用根节点）
   */
  children?: ReactNode;
  /**
   * 命令列表，遵循 kbar 的 Action 结构
   */
  actions?: Action[];
  /**
   * kbar 的额外配置，如动画时长、开关回调等
   */
  options?: KBarOptions;
  /**
   * 附加到命令面板弹层的类名，便于自定义样式
   */
  className?: string;
}

const CLASS_NAME = 'react-kbar';

/**
 * 基于 kbar 的命令面板（Cmd/Ctrl + K）封装：开箱即用的浮层、搜索框与结果列表。
 */
export function ReactKbar({ actions, options, className, children }: ReactKbarProps) {
  return (
    <KBarProvider actions={actions} options={options}>
      <KBarPortal>
        <KBarPositioner className={`${CLASS_NAME}__positioner`}>
          <KBarAnimator
            className={[`${CLASS_NAME}__animator`, className].filter(Boolean).join(' ')}
          >
            <KBarSearch className={`${CLASS_NAME}__search`} />
            <Results />
          </KBarAnimator>
        </KBarPositioner>
      </KBarPortal>
      {children}
    </KBarProvider>
  );
}

export default ReactKbar;
