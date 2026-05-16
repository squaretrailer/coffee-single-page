import { render, screen, waitFor } from '@testing-library/react';
import Home from '../pages/Home';
import { getStoreInfo } from '../services/Productservice';

jest.mock('../services/Productservice');

describe('Home Page', () => {
  it('displays store information after loading', async () => {
    const mockStore = {
      name: 'Test Coffee Shop',
      description: 'Test description',
      phone_number: '123-4567'
    };
    getStoreInfo.mockResolvedValue(mockStore);

    render(<Home />);
    
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByText('Test Coffee Shop')).toBeInTheDocument();
      expect(screen.getByText('Test description')).toBeInTheDocument();
      expect(screen.getByText('Contact: 123-4567')).toBeInTheDocument();
    });
  });
});