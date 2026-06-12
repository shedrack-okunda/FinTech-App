import React from "react";
import { Wallet } from "lucide-react";

function App() {
	return (
		<div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
			<div className="bg-white p-8 rounded-2xl shadow-sm max-w-md w-full border border-gray-100 text-center">
				<div className="inline-flex items-center justify-center p-3 bg-brand-primary/10 rounded-xl text-brand-primary mb-4">
					<Wallet className="w-8 h-8" />
				</div>
				<h1 className="text-2xl font-bold text-gray-900 tracking-tight">
					Fintech Dashboard Prototype
				</h1>
				<p className="text-gray-500 mt-2">
					MERN + TypeScript + Tailwind CSS Workspace Configured.
				</p>
				<div className="mt-6 flex gap-2 justify-center">
					<span className="px-3 py-1 bg-feedback-success/10 text-feedback-success text-xs font-medium rounded-full">
						Database Pending
					</span>
					<span className="px-3 py-1 bg-brand-secondary/10 text-brand-secondary text-xs font-medium rounded-full">
						Tailwind Active
					</span>
				</div>
			</div>
		</div>
	);
}

export default App;
