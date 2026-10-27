import { AttendanceForm } from './AttendanceForm';
import './App.css';

export default function App() {
  return (
    <main>
      <h1>婚礼出席登记</h1>
      <p className="intro">请填写您的姓名和出席人数，期待与您相见。</p>
      <AttendanceForm />
    </main>
  );
}
