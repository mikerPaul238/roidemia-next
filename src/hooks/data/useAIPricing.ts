import PurchaseService from '@/services/PurchaseService';
import useSWR from 'swr';

const useAIPricing = () => {
    const { data, error, isLoading, isValidating, mutate } = useSWR('/api/ai-pricing', PurchaseService.getLLMModels);

    return { data, error, isLoading, isValidating, mutate };
};

export default useAIPricing;
