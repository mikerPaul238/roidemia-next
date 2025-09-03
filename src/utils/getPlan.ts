import { PLAN_TYPES } from '@/constants/plan';
import { PlanType } from '@/types/plan';

export const getPlanName = (plan: PlanType) => {
    switch (plan) {
        case PLAN_TYPES.ADMIN:
            return 'スーパーアドミン';
        case PLAN_TYPES.PRO:
            return 'プロ';
        case PLAN_TYPES.ENTERPRISE:
            return 'エンタープライズ';
        case PLAN_TYPES.PLUS:
            return 'プラス';
        case PLAN_TYPES.FREE:
            return 'フリー';
        default:
            return 'フリー';
    }
};
