import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import DiagramCanvas from '@/components/diagram/DiagramCanvas';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Lock } from 'lucide-react';
import logoCoppePng from '@/assets/logo-coppe.png';

const SITE_PASSWORD = 'coppe2026'; // Altere a senha aqui

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const auth = sessionStorage.getItem('diagram-auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === SITE_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('diagram-auth', 'true');
      setError('');
    } else {
      setError('Senha incorreta');
    }
  };

  if (!isAuthenticated) {
    return (
      <>
        <Helmet>
          <title>Acesso Restrito | COPPE UFRJ</title>
        </Helmet>
        <main className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-[hsl(340,40%,12%)] via-[hsl(340,50%,8%)] to-[hsl(340,40%,15%)]">
          <div className="w-full max-w-md p-8">
            <div className="flex flex-col items-center gap-6">
              <img
                src={logoCoppePng}
                alt="COPPE UFRJ"
                className="h-16 w-auto object-contain drop-shadow-lg"
              />
              
              <div className="text-center">
                <h1 className="text-xl font-bold text-white mb-2">
                  Acesso Restrito
                </h1>
                <p className="text-white/60 text-sm">
                  Digite a senha para visualizar o diagrama
                </p>
              </div>

              <form onSubmit={handleSubmit} className="w-full space-y-4">
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                  <Input
                    type="password"
                    placeholder="Senha de acesso"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-white/40"
                  />
                </div>
                
                {error && (
                  <p className="text-red-400 text-sm text-center">{error}</p>
                )}

                <Button 
                  type="submit" 
                  className="w-full bg-[#8B1538] hover:bg-[#6d1029] text-white"
                >
                  Entrar
                </Button>
              </form>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Centro de Soluções de Baixo Carbono | COPPE UFRJ</title>
        <meta 
          name="description" 
          content="Explore o Centro de Soluções de Baixo Carbono da COPPE/UFRJ - Diagrama interativo das áreas de pesquisa em energia limpa, CCUS, hidrogênio e sustentabilidade." 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      </Helmet>
      <main className="w-full h-screen overflow-hidden bg-background touch-manipulation">
        <DiagramCanvas />
      </main>
    </>
  );
};

export default Index;
