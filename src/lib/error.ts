type AppErrorParams = {
	name: string;
	message: string;
	errors: string[];
};

export class AppError extends Error {
	params: AppErrorParams;

	constructor(params?: Partial<AppErrorParams>) {
		super();

		const defaultParams: AppErrorParams = {
			name: "AppError",
			message: "Opppssss...!",
			errors: [],
		};

		if (params) {
			this.params = {
				...defaultParams,
				...params,
			};
		} else {
			this.params = defaultParams;
		}

		// set base Error consturctor message field
		this.message = this.params.message;
	}
}
