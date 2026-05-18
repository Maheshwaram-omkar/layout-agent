export default function JsonViewer({ data }) {
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}