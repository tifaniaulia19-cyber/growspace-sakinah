import { STATUS } from '../../lib/sewa';

export default function StatusBadge({ status }) {
    const [label, cls] = STATUS[status] || [status, 'bg-cream/15 text-cream'];
    return <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${cls}`}>{label}</span>;
}
