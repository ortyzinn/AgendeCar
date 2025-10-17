'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ThemeToggle } from '@/components/theme-toggle';
import { useAppContext } from '@/context/app-context';
import type { ChangeEvent } from 'react';
import { Settings } from 'lucide-react';

export default function ConfiguracoesPage() {
  const { 
    logoUrl, setLogoUrl, 
    companyName, setCompanyName,
    companyEmail, setCompanyEmail,
    companyPhone, setCompanyPhone,
    companyLocation, setCompanyLocation
  } = useAppContext();

  const handleLogoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCompanyName(event.target.value);
  }
  
  const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCompanyEmail(event.target.value);
  }
  
  const handlePhoneChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCompanyPhone(event.target.value);
  }

  const handleLocationChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCompanyLocation(event.target.value);
  }

  return (
    <div className="space-y-6">
      <div className='flex items-center gap-4'>
        <Settings className="h-8 w-8 text-primary drop-shadow-[0_0_0.3rem_hsl(var(--primary))]" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Configurações</h1>
          <p className="text-muted-foreground">
            Personalize as informações da sua empresa e preferências do sistema.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informações da Empresa</CardTitle>
          <CardDescription>
            Atualize o nome e o logotipo da sua empresa.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="company-name">Nome da Empresa</Label>
            <Input id="company-name" placeholder="Sua Empresa de Estética" value={companyName || ''} onChange={handleNameChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="logo">Logotipo</Label>
            <Input id="logo" type="file" accept="image/*" onChange={handleLogoChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company-email">Email</Label>
            <Input id="company-email" type="email" placeholder="contato@suaempresa.com" value={companyEmail || ''} onChange={handleEmailChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company-phone">Telefone</Label>
            <Input id="company-phone" type="tel" placeholder="(XX) XXXXX-XXXX" value={companyPhone || ''} onChange={handlePhoneChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company-location">Localização</Label>
            <Input id="company-location" placeholder="Seu endereço completo" value={companyLocation || ''} onChange={handleLocationChange} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Horários de Funcionamento</CardTitle>
          <CardDescription>
            Defina os horários em que sua empresa está aberta.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="working-hours-start">Início do expediente</Label>
            <Input id="working-hours-start" type="time" className="w-40" defaultValue="08:00" />
          </div>
           <div className="flex items-center justify-between">
            <Label htmlFor="working-hours-end">Fim do expediente</Label>
            <Input id="working-hours-end" type="time" className="w-40" defaultValue="18:00" />
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Aparência</CardTitle>
          <CardDescription>
            Personalize a aparência do aplicativo.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <Label>Tema</Label>
              <p className="text-sm text-muted-foreground">
                Selecione o tema claro ou escuro.
              </p>
            </div>
            <ThemeToggle />
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-end">
        <Button>Salvar Alterações</Button>
      </div>
    </div>
  );
}
