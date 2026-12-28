import { leadService } from '$lib/services/leads';
import type { PageServerLoad } from './$types';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ locals: { safeGetSession } }) => {
  const { session, user } = await safeGetSession();
  if (!session) {
    throw redirect(303, '/auth');
  }

  const leads = await leadService.getAll();
  return { session, user, leads };
};
