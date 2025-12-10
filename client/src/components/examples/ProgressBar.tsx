import { ProgressBar } from "../ProgressBar";

export default function ProgressBarExample() {
  return (
    <div className="p-4 max-w-xl">
      <ProgressBar current={7} total={20} />
    </div>
  );
}
