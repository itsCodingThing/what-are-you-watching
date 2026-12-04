import { Input } from "@/components/ui/input";

export default function Search() {
	return (
		<form
			onSubmit={(e) => {
				e.preventDefault();
			}}
		>
			<Input name="search" autoComplete="off" placeholder="search..." />
		</form>
	);
}
