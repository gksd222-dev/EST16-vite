/*
  상세 페이지(page.tsx)와 같은 레이아웃의 스켈레톤 UI
  - page.tsx가 데이터를 기다리는 동안 Suspense fallback으로 자동 표시됨 (stream)
  - animate-pulse : 깜빡이는 로딩 효과
*/

function Loading() {
  return (
    <div className="flex p-4 flex-col gap-3 animate-pulse" aria-busy="true" aria-label="사진 불러오는 중">
      {/* h2 : 제목 */}
      <div className="h-7 w-48 rounded bg-gray-300 dark:bg-gray-700" />

      {/* h3 : Image Id */}
      <div className="h-6 w-32 rounded bg-gray-300 dark:bg-gray-700" />

      {/* Image : 실제 이미지 비율과 비슷하게 3:2 */}
      <div className="w-full aspect-[3/2] rounded bg-gray-300 dark:bg-gray-700" />

      {/* h3 : Photo by */}
      <div className="h-6 w-40 rounded bg-gray-300 dark:bg-gray-700" />

      {/* p : Image URL */}
      <div className="h-5 w-3/4 rounded bg-gray-300 dark:bg-gray-700" />
    </div>
  )
}
export default Loading
