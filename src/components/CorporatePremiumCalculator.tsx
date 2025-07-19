
'use client';

import React, { useState, useId } from 'react';
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, X, Calculator } from 'lucide-react';

const PREMIUMS = {
  inpatient: 513,
  outpatient: {
    "Option 1": 638,
    "Option 2": 819,
  },
  catastrophe: {
    "Level 1": 400,
    "Level 2": 575,
    "Level 3": 675,
  }
};

type OutpatientOption = keyof typeof PREMIUMS.outpatient;
type CatastropheOption = keyof typeof PREMIUMS.catastrophe;

type PlanConfiguration = {
  id: string;
  outpatientOption: OutpatientOption;
  catastropheOption: CatastropheOption;
  monthlyPremium: number;
  numberOfEmployees: number;
};

export default function CorporatePremiumCalculator() {
  const [plans, setPlans] = useState<PlanConfiguration[]>([]);
  const [totalMonthly, setTotalMonthly] = useState(0);

  const calculateMonthlyPremium = (outpatient: OutpatientOption, catastrophe: CatastropheOption) => {
    return PREMIUMS.inpatient + PREMIUMS.outpatient[outpatient] + PREMIUMS.catastrophe[catastrophe];
  };
  
  const addPlan = () => {
    const defaultOutpatient: OutpatientOption = 'Option 1';
    const defaultCatastrophe: CatastropheOption = 'Level 1';
    const newPlan: PlanConfiguration = {
      id: `plan-${Date.now()}`,
      outpatientOption: defaultOutpatient,
      catastropheOption: defaultCatastrophe,
      monthlyPremium: calculateMonthlyPremium(defaultOutpatient, defaultCatastrophe),
      numberOfEmployees: 1,
    };
    setPlans(prev => [...prev, newPlan]);
  };

  const removePlan = (id: string) => {
    setPlans(prev => prev.filter(plan => plan.id !== id));
  };

  const handleOptionChange = (id: string, type: 'outpatient' | 'catastrophe' | 'employees', value: string | number) => {
    setPlans(prev => prev.map(plan => {
      if (plan.id === id) {
        const updatedPlan = { ...plan };
        if (type === 'outpatient') {
          updatedPlan.outpatientOption = value as OutpatientOption;
        } else if (type === 'catastrophe') {
          updatedPlan.catastropheOption = value as CatastropheOption;
        } else if (type === 'employees') {
            updatedPlan.numberOfEmployees = Number(value);
        }
        updatedPlan.monthlyPremium = calculateMonthlyPremium(updatedPlan.outpatientOption, updatedPlan.catastropheOption);
        return updatedPlan;
      }
      return plan;
    }));
  };
  
  const calculateTotal = () => {
      const total = plans.reduce((acc, plan) => acc + (plan.monthlyPremium * plan.numberOfEmployees), 0);
      setTotalMonthly(total);
  };

  const totalEmployees = plans.reduce((acc, plan) => acc + plan.numberOfEmployees, 0);

  return (
    <Card className="bg-gray-900 border-gray-700 text-white shadow-2xl w-full">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-bold text-primary">Corporate Health Insurance Premium Calculator</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-gray-300">Outpatient Option</TableHead>
                <TableHead className="text-gray-300">Catastrophic Cover</TableHead>
                <TableHead className="text-gray-300">Employees</TableHead>
                <TableHead className="text-right text-gray-300">Monthly Premium (Rs)</TableHead>
                <TableHead className="text-right text-gray-300">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {plans.map(plan => (
                <TableRow key={plan.id} className="border-gray-700">
                  <TableCell>
                    <Select
                      value={plan.outpatientOption}
                      onValueChange={(value) => handleOptionChange(plan.id, 'outpatient', value)}
                    >
                      <SelectTrigger className="bg-gray-800 border-gray-600 w-[200px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 text-white border-gray-600">
                        {Object.keys(PREMIUMS.outpatient).map(opt => (
                           <SelectItem key={opt} value={opt}>{`${opt} (Rs ${PREMIUMS.outpatient[opt as OutpatientOption]})`}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Select
                      value={plan.catastropheOption}
                      onValueChange={(value) => handleOptionChange(plan.id, 'catastrophe', value)}
                    >
                      <SelectTrigger className="bg-gray-800 border-gray-600 w-[200px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 text-white border-gray-600">
                         {Object.keys(PREMIUMS.catastrophe).map(level => (
                           <SelectItem key={level} value={level}>{`${level} (Rs ${PREMIUMS.catastrophe[level as CatastropheOption]})`}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                     <Select
                        value={String(plan.numberOfEmployees)}
                        onValueChange={(value) => handleOptionChange(plan.id, 'employees', Number(value))}
                        >
                        <SelectTrigger className="bg-gray-800 border-gray-600 w-[100px]">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 text-white border-gray-600 max-h-[20rem]">
                            {Array.from({ length: 1001 }, (_, i) => (
                            <SelectItem key={i} value={String(i)}>{i}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right font-mono text-gray-300">{(plan.monthlyPremium * plan.numberOfEmployees).toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="destructive" size="icon" onClick={() => removePlan(plan.id)}>
                        <X className="h-4 w-4" />
                        <span className="sr-only">Remove Plan</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
               {plans.length === 0 && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                        Click "Add Plan" to start building a quote.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex justify-center mt-6">
          <Button onClick={addPlan}>
            <Plus className="mr-2 h-4 w-4" /> Add Plan
          </Button>
        </div>
        
        <div className="flex justify-center mt-6">
            <Button onClick={calculateTotal} size="lg" disabled={plans.length === 0}>
                <Calculator className="mr-2 h-5 w-5" /> Calculate Total Premium
            </Button>
        </div>

        {totalMonthly > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-700 bg-gray-800/50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-center text-primary mb-4">Total Estimated Cost</h3>
                <ul className="space-y-2 text-lg text-gray-200">
                    <li className="flex justify-between">
                        <span>Total Number of Employees:</span>
                        <span className="font-bold text-accent">{totalEmployees.toLocaleString()}</span>
                    </li>
                    <li className="flex justify-between">
                        <span>Total Monthly Premium:</span>
                        <span className="font-bold text-accent">Rs {totalMonthly.toLocaleString()}</span>
                    </li>
                    <li className="flex justify-between">
                        <span>Total Annual Premium:</span>
                        <span className="font-bold text-accent">Rs {(totalMonthly * 12).toLocaleString()}</span>
                    </li>
                </ul>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
