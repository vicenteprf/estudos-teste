import { countPending, createTask, type Task } from './function';

describe('createTask', () => {
	it('deve criar uma tarefa com os dados informados', () => {
		const task = createTask(1, 'Estudar Jest', 'alta');

		expect(task).toEqual({
			id: 1,
			title: 'Estudar Jest',
			done: false,
			priority: 'alta',
		});
	});

	it('deve usar prioridade media quando nenhuma for informada', () => {
		const task = createTask(1, 'Estudar Jest');

		expect(task).toEqual({
			id: 1,
			title: 'Estudar Jest',
			done: false,
			priority: 'media',
		});
	});

	it('deve remover espaços do início e do fim do título', () => {
		const task = createTask(1, ' Estudar Jest ');

		expect(task).toEqual({
			id: 1,
			title: 'Estudar Jest',
			done: false,
			priority: 'media',
		});
	});

	it('deve lançar erro quando o título tiver menos de 3 caracteres', () => {
		expect(() => createTask(1, 'JS')).toThrow(
			'O título deve ter pelo menos 3 caracteres',
		);
	});

	it('deve lançar erro quando o título tiver apenas espaços', () => {
		expect(() => createTask(1, '      ')).toThrow(
			'O título deve ter pelo menos 3 caracteres',
		);
	});

	it('deve aceitar título com exatamente 3 caracteres', () => {
		const task = createTask(1, 'new');

		expect(task).toEqual({
			id: 1,
			title: 'new',
			done: false,
			priority: 'media',
		});
	});
});

describe('countPending', () => {
	it('deve retornar todas as tasks pendentes', () => {
		const tasks: Task[] = [
			{
				id: 1,
				title: 'Estudar JS',
				done: false,
				priority: 'media',
			},
			{
				id: 2,
				title: 'Estudar TS',
				done: false,
				priority: 'alta',
			},
			{
				id: 3,
				title: 'Estudar React',
				done: false,
				priority: 'media',
			},
		];
		expect(countPending(tasks)).toBe(3);
	});

	it('deve retornar apenas as tasks pendentes', () => {
		const tasks: Task[] = [
			{
				id: 1,
				title: 'Estudar JS',
				done: false,
				priority: 'media',
			},
			{
				id: 2,
				title: 'Estudar TS',
				done: true,
				priority: 'alta',
			},
			{
				id: 3,
				title: 'Estudar React',
				done: false,
				priority: 'media',
			},
		];

		expect(countPending(tasks)).toBe(2);
	});

	it('deve retornar todas as tasks concluídas', () => {
		const tasks: Task[] = [
			{
				id: 1,
				title: 'Estudar JS',
				done: true,
				priority: 'media',
			},
			{
				id: 2,
				title: 'Estudar TS',
				done: true,
				priority: 'alta',
			},
			{
				id: 3,
				title: 'Estudar React',
				done: true,
				priority: 'media',
			},
		];

		expect(countPending(tasks)).toBe(0);
	});

	it('deve retornar 0 quando a lista estiver vazia', () => {
		const tasks: Task[] = [];

		expect(countPending(tasks)).toBe(0);
	});
});
