
'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Calculator } from 'lucide-react';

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

type Employee = {
  id: number;
  outpatientOption: keyof typeof PREMIUMS.outpatient;
  catastropheOption: keyof typeof PREMIUMS.catastrophe;
};

export default function CorporatePremiumCalculator() {
  const [employees, setEmployees] = useState<Employee[]>([
    { id: 1, outpatientOption: 'Option 1', catastropheOption: 'Level 1' },
  ]);
  const [totalMonthly, setTotalMonthly] = useState<number | null>(null);
  const [totalAnnual, setTotalAnnual] = useState<number | null>(null);

  const calculateMonthlyPremium = (employee: Employee) => {
    return PREMIUMS.inpatient + PREMIUMS.outpatient[employee.outpatientOption] + PREMIUMS.catastrophe[employee.catastropheOption];
  };

  const handleCalculateClick = () => {
    const newTotalMonthly = employees.reduce((acc, emp) => acc + calculateMonthlyPremium(emp), 0);
    setTotalMonthly(newTotalMonthly);
    setTotalAnnual(newTotalMonthly * 12);
  };

  const addEmployee = () => {
    setEmployees(prev => [...prev, {
      id: prev.length + 1,
      outpatientOption: 'Option 1',
      catastropheOption: 'Level 1'
    }]);
    // Reset totals when a new employee is added to force recalculation
    setTotalMonthly(null);
    setTotalAnnual(null);
  };

  const handleOptionChange = (id: number, type: 'outpatient' | 'catastrophe', value: string) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === id) {
        if (type === 'outpatient') {
          return { ...emp, outpatientOption: value as keyof typeof PREMIUMS.outpatient };
        }
        if (type === 'catastrophe') {
          return { ...emp, catastropheOption: value as keyof typeof PREMIUMS.catastrophe };
        }
      }
      return emp;
    }));
    // Reset totals when options change to force recalculation
    setTotalMonthly(null);
    setTotalAnnual(null);
  };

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
                <TableHead className="text-gray-300">Employee</TableHead>
                <TableHead className="text-gray-300">Outpatient Option</TableHead>
                <TableHead className="text-gray-300">Catastrophic Cover</TableHead>
                <TableHead className="text-right text-gray-300">Monthly Premium (Rs)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map(employee => (
                <TableRow key={employee.id} className="border-gray-700">
                  <TableCell className="font-medium text-gray-300">Employee {employee.id}</TableCell>
                  <TableCell>
                    <Select
                      value={employee.outpatientOption}
                      onValueChange={(value) => handleOptionChange(employee.id, 'outpatient', value)}
                    >
                      <SelectTrigger className="bg-gray-800 border-gray-600 w-[200px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 text-white border-gray-600">
                        {Object.keys(PREMIUMS.outpatient).map(opt => (
                           <SelectItem key={opt} value={opt}>{`${opt} (Rs ${PREMIUMS.outpatient[opt as keyof typeof PREMIUMS.outpatient]})`}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Select
                      value={employee.catastropheOption}
                      onValueChange={(value) => handleOptionChange(employee.id, 'catastrophe', value)}
                    >
                      <SelectTrigger className="bg-gray-800 border-gray-600 w-[200px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 text-white border-gray-600">
                         {Object.keys(PREMIUMS.catastrophe).map(level => (
                           <SelectItem key={level} value={level}>{`${level} (Rs ${PREMIUMS.catastrophe[level as keyof typeof PREMIUMS.catastrophe]})`}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right font-mono text-gray-300">{calculateMonthlyPremium(employee).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex justify-center mt-6">
          <Button onClick={addEmployee}>
            <Plus className="mr-2 h-4 w-4" /> Add Employee
          </Button>
        </div>
        
        <div className="flex justify-center mt-6">
            <Button onClick={handleCalculateClick} size="lg">
                <Calculator className="mr-2 h-5 w-5" /> Calculate Total Premium
            </Button>
        </div>

        {totalMonthly !== null && totalAnnual !== null && (
            <div className="mt-8 pt-6 border-t border-gray-700 bg-gray-800/50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-center text-primary mb-4">Total Estimated Cost</h3>
                <ul className="space-y-2 text-lg text-gray-200">
                    <li className="flex justify-between">
                    <span>Total Monthly Premium:</span>
                    <span className="font-bold text-accent">Rs {totalMonthly.toLocaleString()}</span>
                    </li>
                    <li className="flex justify-between">
                    <span>Total Annual Premium:</span>
                    <span className="font-bold text-accent">Rs {totalAnnual.toLocaleString()}</span>
                    </li>
                </ul>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
