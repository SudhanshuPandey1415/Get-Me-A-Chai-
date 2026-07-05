export default function Loading() {
    // You can add any UI inside Loading, including a Skeleton.
    return (
        <div className="flex justify-center items-center min-h-[80vh] text-white">
            <div className="flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-t-blue-500 border-r-transparent border-b-blue-500 border-l-transparent rounded-full animate-spin"></div>
                <h2 className="mt-4 text-xl font-medium text-slate-400">Pouring your chai...</h2>
            </div>
        </div>
    )
}
