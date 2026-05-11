'use client'
import { XIcon } from "lucide-react"
import { useState } from "react"
import { toast } from "react-hot-toast"

const AddressModal = ({ setShowAddressModal }) => {

    const [address, setAddress] = useState({
        name: '',
        email: '',
        street: '',
        city: '',
        state: '',
        zip: '',
        country: '',
        phone: ''
    })

    const handleAddressChange = (e) => {
        setAddress({
            ...address,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setShowAddressModal(false)
    }

  return (
    <div
      className="fixed inset-0 z-[60] flex min-h-screen items-center justify-center bg-slate-950/30 px-4 py-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg bg-white rounded-[32px] shadow-2xl border border-slate-100 overflow-hidden relative">
        <button
          type="button"
          onClick={() => setShowAddressModal(false)}
          className="absolute top-6 right-6 p-2 bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all z-10"
        >
          <XIcon size={20} />
        </button>

        <form 
          onSubmit={e => toast.promise(handleSubmit(e), { loading: 'Saving address...' })} 
          className="p-8 sm:p-10 space-y-6"
        >
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Add New Address</h2>
            <p className="text-sm text-slate-500 font-medium">Please provide your shipping details.</p>
          </div>

          <div className="grid gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Full Name</label>
              <input name="name" onChange={handleAddressChange} value={address.name} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 placeholder:text-slate-400" type="text" placeholder="John Doe" required />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Email</label>
                <input name="email" onChange={handleAddressChange} value={address.email} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 placeholder:text-slate-400" type="email" placeholder="john@example.com" required />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Phone</label>
                <input name="phone" onChange={handleAddressChange} value={address.phone} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 placeholder:text-slate-400" type="text" placeholder="+1 (555) 000-0000" required />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Street Address</label>
              <input name="street" onChange={handleAddressChange} value={address.street} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 placeholder:text-slate-400" type="text" placeholder="123 Main St" required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">City</label>
                <input name="city" onChange={handleAddressChange} value={address.city} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 placeholder:text-slate-400" type="text" placeholder="City" required />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">State</label>
                <input name="state" onChange={handleAddressChange} value={address.state} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 placeholder:text-slate-400" type="text" placeholder="State" required />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Zip Code</label>
                <input name="zip" onChange={handleAddressChange} value={address.zip} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 placeholder:text-slate-400" type="number" placeholder="00000" required />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Country</label>
                <input name="country" onChange={handleAddressChange} value={address.country} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 placeholder:text-slate-400" type="text" placeholder="Country" required />
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button className="w-full bg-slate-900 text-white py-4 rounded-full text-sm font-bold shadow-lg shadow-slate-900/10 hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-900/20 active:scale-[0.98] transition-all uppercase tracking-widest">
              Save Address
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddressModal