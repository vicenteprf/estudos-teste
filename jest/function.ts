export type Priority = 'baixa' | 'media' | 'alta';

export type Task = {
	id: number;
	title: string;
	done: boolean;
	priority: Priority;
};

export function createTask(
	id: number,
	title: string,
	priority: Priority = 'media',
): Task {
	const trimmed = title.trim();

	if (trimmed.length < 3)
		throw new Error('O título deve ter pelo menos 3 caracteres');

	return {
		id,
		title: trimmed,
		done: false,
		priority,
	};
}

export function countPending(tasks: Task[]): number {
	return tasks.filter((task) => !task.done).length;
}
