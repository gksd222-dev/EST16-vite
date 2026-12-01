function SubLayout({children}:{children:React.ReactNode}) {
  return (
    <div className="bg-gray-800 pt-2">
      <p className="bg-sky-800 text-center text-xs py-2 rounded m-2">🎆 Lorem Picsum 🏞️</p>
      {children}
    </div>
  )
}
export default SubLayout