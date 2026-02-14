interface StatusBadgeProps {
    status: string;
}

const statusStyles: Record<string, { bg: string; text: string }> = {
    pending: { bg: 'bg-yellow-900/30', text: 'text-yellow-400' },
    processing: { bg: 'bg-blue-900/30', text: 'text-blue-400' },
    shipped: { bg: 'bg-purple-900/30', text: 'text-purple-400' },
    delivered: { bg: 'bg-green-900/30', text: 'text-green-400' },
    cancelled: { bg: 'bg-red-900/30', text: 'text-red-400' },
    active: { bg: 'bg-green-900/30', text: 'text-green-400' },
    inactive: { bg: 'bg-gray-900/30', text: 'text-gray-400' },
    approved: { bg: 'bg-green-900/30', text: 'text-green-400' },
    rejected: { bg: 'bg-red-900/30', text: 'text-red-400' },
    default: { bg: 'bg-gray-900/30', text: 'text-gray-400' }
};

export function StatusBadge({ status }: StatusBadgeProps) {
    const normalizedStatus = status?.toLowerCase() || 'default';
    const style = statusStyles[normalizedStatus] || statusStyles.default;

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${style.bg} ${style.text}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
    );
}
