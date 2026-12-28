/**
 * Shared exam engine for every MSDEVBUILD site (@msdevbuild/config/exam).
 *
 *   Page:   <ExamRunner …/> from @msdevbuild/config/components/exam/ExamRunner.astro
 *   Client: mountExam({ highlight, onResult }) in the page's <script>
 *   Build:  sealPaper(spec, modules, lessons) from @msdevbuild/config/exam/build in a paper.json route
 *   Bank:   ExamSpec / ExamQuestion from @msdevbuild/config/exam/types
 */
export { mountExam, type ExamOptions, type SignedExam } from './ui';
export * from './engine';
export type { SealedPaper, SealedQuestion } from './sealed';
