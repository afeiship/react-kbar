import { expect, test } from '@rstest/core';
import { act, render, screen } from '@testing-library/react';
import { useKBar } from 'kbar';
import { ReactKbar } from '../src/react-kbar';

// 借助 kbar 的 query.toggle() 在测试里唤出面板
function OpenTrigger() {
  const { query } = useKBar();
  return <button onClick={() => query.toggle()}>打开</button>;
}

test('渲染 children 内容', () => {
  render(
    <ReactKbar>
      <button>触发菜单</button>
    </ReactKbar>,
  );
  expect(screen.getByRole('button', { name: '触发菜单' })).toBeInTheDocument();
});

test('不传 actions 时仍可正常渲染 children', () => {
  render(
    <ReactKbar>
      <span>无 actions</span>
    </ReactKbar>,
  );
  expect(screen.getByText('无 actions')).toBeInTheDocument();
});

test('默认导出与具名导出指向同一组件', async () => {
  const mod = await import('../src/index');
  expect(mod.default).toBe(ReactKbar);
  expect(mod.ReactKbar).toBe(ReactKbar);
});

test('唤出面板后渲染浮层与搜索框', () => {
  const { container } = render(
    <ReactKbar actions={[{ id: 'blog', name: '打开博客', perform: () => {} }]}>
      <OpenTrigger />
    </ReactKbar>,
  );
  act(() => {
    screen.getByRole('button', { name: '打开' }).click();
  });
  expect(screen.getByPlaceholderText('Type a command or search…')).toBeInTheDocument();
  // KBarPortal 把浮层挂到 document.body；结果项由虚拟滚动按真实尺寸渲染，happy-dom 下不产出
  expect(document.body.querySelector('.react-kbar__animator')).not.toBeNull();
  expect(container.querySelector('.react-kbar__positioner')).toBeNull();
});
