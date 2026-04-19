export function MyButton({ onCustomClick }: { onCustomClick: () => void }) {
  return (
    <button onClick={onCustomClick}>
      plus count
    </button>
  );
}