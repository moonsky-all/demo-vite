import './App.css'
import type { ColumnsDefine } from '@visactor/vtable/es/ts-types';
import { ListTable } from '@visactor/react-vtable';
import { themes } from '@visactor/vtable';

const columns: ColumnsDefine = [
  {title: '姓名', field: 'name'},
  {title: '年龄', field: 'age'},
];

const data = [
  {name: '掌声', age: 23},
  {name: '里斯', age: 23},
];

export default function App() {

  return (
    <ListTable
      dragOrder={{ dragHeaderMode: 'row' }}
      theme={themes.DEFAULT}
      widthMode="autoWidth"
      autoFillWidth={true}
      frozenColCount={1}
      rightFrozenColCount={1}
      widthAdaptiveMode="only-body"
      showHeader={true}
      animationAppear={{ type: 'all', direction: 'row' }}
      rowSeriesNumber={{ title: '#', width: 40 }}
      defaultRowHeight={28}
      columns={columns}
      records={data}
    />
  )
}

