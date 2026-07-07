'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

export default function GpaCalculator() {
  const [courses, setCourses] = useState([{ name: 'Course 1', credits: 3, grade: 'A' }]);
  const [result, setResult] = useState<{ gpa: number; totalCredits: number } | null>(null);

  const gradePoints: Record<string, number> = {
    'A+': 4.0, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'F': 0.0,
  };

  const addCourse = () => {
    setCourses([...courses, { name: `Course ${courses.length + 1}`, credits: 3, grade: 'A' }]);
  };

  const updateCourse = (index: number, field: string, value: any) => {
    const updated = [...courses];
    updated[index] = { ...updated[index], [field]: value };
    setCourses(updated);
  };

  const removeCourse = (index: number) => {
    setCourses(courses.filter((_, i) => i !== index));
  };

  const calculate = () => {
    let totalPoints = 0;
    let totalCredits = 0;

    courses.forEach(course => {
      const points = gradePoints[course.grade] || 0;
      totalPoints += points * course.credits;
      totalCredits += course.credits;
    });

    const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
    setResult({ gpa: Math.round(gpa * 100) / 100, totalCredits });
  };

  const grades = Object.keys(gradePoints);

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {courses.map((course, i) => (
        <Card key={i}>
          <CardContent className="pt-4">
            <div className="grid grid-cols-4 gap-4">
              <Input value={course.name} onChange={(e) => updateCourse(i, 'name', e.target.value)} placeholder="Course" />
              <Input type="number" value={course.credits} onChange={(e) => updateCourse(i, 'credits', Number(e.target.value))} />
              <select value={course.grade} onChange={(e) => updateCourse(i, 'grade', e.target.value)} className="border rounded px-2">
                {grades.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              <Button variant="ghost" onClick={() => removeCourse(i)} disabled={courses.length === 1}>Remove</Button>
            </div>
          </CardContent>
        </Card>
      ))}

      <Button onClick={addCourse} variant="outline">Add Course</Button>

      <Button onClick={calculate} className="gap-2 w-full">
        <GraduationCap className="h-4 w-4" />
        Calculate GPA
      </Button>

      {result && (
        <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30 text-center">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Your GPA</p>
            <p className="text-4xl font-bold">{result.gpa.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground">{result.totalCredits} credit hours</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
