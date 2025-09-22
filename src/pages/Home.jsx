import { motion } from 'framer-motion'
export default function Home(){
  return (
    <div className="p-8">
      {/* Frame 1 */}
      <div className="card mb-6">
        <h2 className="text-3xl font-extrabold text-indigo-700">Welcome to Your Book Haven 📚</h2>
        <p className="mt-2 text-gray-700">Discover, read, and buy—beautiful UI, fast experience.</p>
      </div>

      {/* Frame 2: Features */}
      <motion.div className="grid md:grid-cols-3 gap-6" initial={{opacity:0}} animate={{opacity:1}}>
        <div className="card">
          <h3 className="font-bold">Curated Selection</h3>
          <p className="mt-1 text-sm text-gray-600">Handpicked titles across genres.</p>
        </div>
        <div className="card">
          <h3 className="font-bold">Secure Checkout</h3>
          <p className="mt-1 text-sm text-gray-600">Powered by Firebase Auth & Firestore.</p>
        </div>
        <div className="card">
          <h3 className="font-bold">Responsive UI</h3>
          <p className="mt-1 text-sm text-gray-600">Looks great on mobile & desktop.</p>
        </div>
      </motion.div>

      {/* Frame 3: CTA */}
      <div className="mt-6 card text-center">
        <h3 className="text-xl font-bold">Start browsing now</h3>
        <p className="mt-2">Go to the Catalogue to see all available books.</p>
      </div>
    </div>
  )
}
