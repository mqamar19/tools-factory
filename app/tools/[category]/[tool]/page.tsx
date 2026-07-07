'use client';

import { useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { ToolWrapper } from '@/components/tool-wrapper';
import { categories, getToolById } from '@/lib/tools';

// Text & Data tools
const WordCounterTool = dynamic(() => import('@/tools/text-data/word-counter'), { ssr: false });
const LoremIpsumTool = dynamic(() => import('@/tools/text-data/lorem-ipsum'), { ssr: false });
const CaseConverterTool = dynamic(() => import('@/tools/text-data/case-converter'), { ssr: false });
const JsonFormatterTool = dynamic(() => import('@/tools/text-data/json-formatter'), { ssr: false });
const StringGeneratorTool = dynamic(() => import('@/tools/text-data/string-generator'), { ssr: false });
const JsonToCsvTool = dynamic(() => import('@/tools/text-data/json-csv'), { ssr: false });
const YamlToJsonTool = dynamic(() => import('@/tools/text-data/yaml-json'), { ssr: false });
const RemoveDuplicatesTool = dynamic(() => import('@/tools/text-data/remove-duplicates'), { ssr: false });
const SortLinesTool = dynamic(() => import('@/tools/text-data/sort-lines'), { ssr: false });
const MarkdownEditorTool = dynamic(() => import('@/tools/text-data/markdown-editor'), { ssr: false });
const MorseCodeTool = dynamic(() => import('@/tools/text-data/morse-code'), { ssr: false });
const HashtagGeneratorTool = dynamic(() => import('@/tools/text-data/hashtag-generator'), { ssr: false });
const NameGeneratorTool = dynamic(() => import('@/tools/text-data/name-generator'), { ssr: false });
const EmojiRemoverTool = dynamic(() => import('@/tools/text-data/emoji-remover'), { ssr: false });
const FakeDataTool = dynamic(() => import('@/tools/text-data/fake-data'), { ssr: false });

// Security tools
const PasswordGeneratorTool = dynamic(() => import('@/tools/security/password-generator'), { ssr: false });
const HashGeneratorTool = dynamic(() => import('@/tools/security/hash-generator'), { ssr: false });
const Base64Tool = dynamic(() => import('@/tools/security/base64'), { ssr: false });
const UrlEncoderTool = dynamic(() => import('@/tools/security/url-encoder'), { ssr: false });
const IpLookupTool = dynamic(() => import('@/tools/security/ip-lookup'), { ssr: false });
const JwtDecoderTool = dynamic(() => import('@/tools/security/jwt-decoder'), { ssr: false });
const PasswordStrengthTool = dynamic(() => import('@/tools/security/password-strength'), { ssr: false });
const AesEncryptTool = dynamic(() => import('@/tools/security/aes-encrypt'), { ssr: false });

// File & Media tools
const ImageResizerTool = dynamic(() => import('@/tools/file-media/image-resizer'), { ssr: false });
const ImageCropperTool = dynamic(() => import('@/tools/file-media/image-cropper'), { ssr: false });
const ImageToBase64Tool = dynamic(() => import('@/tools/file-media/image-to-base64'), { ssr: false });
const SvgToPngTool = dynamic(() => import('@/tools/file-media/svg-to-png'), { ssr: false });
const ImageCompressorTool = dynamic(() => import('@/tools/file-media/image-compressor'), { ssr: false });
const YtThumbnailTool = dynamic(() => import('@/tools/file-media/yt-thumbnail'), { ssr: false });
const JpgPngTool = dynamic(() => import('@/tools/file-media/jpg-png'), { ssr: false });
const WebpConverterTool = dynamic(() => import('@/tools/file-media/webp-converter'), { ssr: false });
const TextToPdfTool = dynamic(() => import('@/tools/file-media/text-to-pdf'), { ssr: false });
const MergePdfTool = dynamic(() => import('@/tools/file-media/merge-pdf'), { ssr: false });
const SplitPdfTool = dynamic(() => import('@/tools/file-media/split-pdf'), { ssr: false });
const MergeTextTool = dynamic(() => import('@/tools/file-media/merge-text'), { ssr: false });
const RotatePdfTool = dynamic(() => import('@/tools/file-media/rotate-pdf'), { ssr: false });
const PdfCompressorTool = dynamic(() => import('@/tools/file-media/pdf-compressor'), { ssr: false });
const CertificateMakerTool = dynamic(() => import('@/tools/file-media/certificate-maker'), { ssr: false });
const IdCardMakerTool = dynamic(() => import('@/tools/file-media/id-card-maker'), { ssr: false });
const ThumbnailMakerTool = dynamic(() => import('@/tools/file-media/thumbnail-maker'), { ssr: false });

// Finance tools
const LoanCalculatorTool = dynamic(() => import('@/tools/finance/loan-calculator'), { ssr: false });
const RoiCalculatorTool = dynamic(() => import('@/tools/finance/roi-calculator'), { ssr: false });
const SalaryCalculatorTool = dynamic(() => import('@/tools/finance/salary-calculator'), { ssr: false });
const InflationCalculatorTool = dynamic(() => import('@/tools/finance/inflation-calculator'), { ssr: false });
const GstCalculatorTool = dynamic(() => import('@/tools/finance/gst-calculator'), { ssr: false });
const EmiCalculatorTool = dynamic(() => import('@/tools/finance/emi-calculator'), { ssr: false });

// Math & Science tools
const CalculatorTool = dynamic(() => import('@/tools/math-science/calculator'), { ssr: false });
const UnitConverterTool = dynamic(() => import('@/tools/math-science/unit-converter'), { ssr: false });
const PercentageCalculatorTool = dynamic(() => import('@/tools/math-science/percentage-calculator'), { ssr: false });
const DaysBetweenTool = dynamic(() => import('@/tools/math-science/days-between'), { ssr: false });
const AgeCalculatorTool = dynamic(() => import('@/tools/math-science/age-calculator'), { ssr: false });
const InterestCalculatorTool = dynamic(() => import('@/tools/math-science/interest-calculator'), { ssr: false });
const ProbabilityTool = dynamic(() => import('@/tools/math-science/probability'), { ssr: false });
const QuadraticSolverTool = dynamic(() => import('@/tools/math-science/quadratic-solver'), { ssr: false });

// Web & Dev tools
const CssGradientTool = dynamic(() => import('@/tools/web-dev/css-gradient'), { ssr: false });
const CssShadowTool = dynamic(() => import('@/tools/web-dev/css-shadow'), { ssr: false });
const HtmlEncoderTool = dynamic(() => import('@/tools/web-dev/html-encoder'), { ssr: false });
const MetaTagTool = dynamic(() => import('@/tools/web-dev/meta-tag'), { ssr: false });
const QrCodeTool = dynamic(() => import('@/tools/web-dev/qr-code'), { ssr: false });
const ColorConverterTool = dynamic(() => import('@/tools/web-dev/color-converter'), { ssr: false });
const TimestampConverterTool = dynamic(() => import('@/tools/web-dev/timestamp-converter'), { ssr: false });
const DiffViewerTool = dynamic(() => import('@/tools/web-dev/diff-viewer'), { ssr: false });
const RegexTesterTool = dynamic(() => import('@/tools/web-dev/regex-tester'), { ssr: false });
const HtmlEditorTool = dynamic(() => import('@/tools/web-dev/html-editor'), { ssr: false });
const CronGeneratorTool = dynamic(() => import('@/tools/web-dev/cron-generator'), { ssr: false });
const SqlFormatterTool = dynamic(() => import('@/tools/web-dev/sql-formatter'), { ssr: false });
const JsonToCodeTool = dynamic(() => import('@/tools/web-dev/json-to-code'), { ssr: false });

// Computer Science tools
const NumberBaseTool = dynamic(() => import('@/tools/computer-science/number-base'), { ssr: false });
const TruthTableTool = dynamic(() => import('@/tools/computer-science/truth-table'), { ssr: false });
const LogicGatesTool = dynamic(() => import('@/tools/computer-science/logic-gates'), { ssr: false });
const BooleanSimplifierTool = dynamic(() => import('@/tools/computer-science/boolean-simplifier'), { ssr: false });
const SubnetCalculatorTool = dynamic(() => import('@/tools/computer-science/subnet-calculator'), { ssr: false });
const AsciiTableTool = dynamic(() => import('@/tools/computer-science/ascii-table'), { ssr: false });
const BigOTool = dynamic(() => import('@/tools/computer-science/big-o'), { ssr: false });

// Health tools
const BmiCalculatorTool = dynamic(() => import('@/tools/health/bmi-calculator'), { ssr: false });
const CalorieCalculatorTool = dynamic(() => import('@/tools/health/calorie-calculator'), { ssr: false });
const BodyFatTool = dynamic(() => import('@/tools/health/body-fat'), { ssr: false });
const WaterIntakeTool = dynamic(() => import('@/tools/health/water-intake'), { ssr: false });
const PregnancyCalculatorTool = dynamic(() => import('@/tools/health/pregnancy-calculator'), { ssr: false });
const PaceCalculatorTool = dynamic(() => import('@/tools/health/pace-calculator'), { ssr: false });

// Business tools
const InvoiceGeneratorTool = dynamic(() => import('@/tools/business/invoice-generator'), { ssr: false });
const ResumeBuilderTool = dynamic(() => import('@/tools/business/resume-builder'), { ssr: false });
const ReceiptGeneratorTool = dynamic(() => import('@/tools/business/receipt-generator'), { ssr: false });
const SignatureGeneratorTool = dynamic(() => import('@/tools/business/signature-generator'), { ssr: false });
const BusinessCardTool = dynamic(() => import('@/tools/business/business-card'), { ssr: false });
const PolicyGeneratorTool = dynamic(() => import('@/tools/business/policy-generator'), { ssr: false });

// Education tools
const GpaCalculatorTool = dynamic(() => import('@/tools/education/gpa-calculator'), { ssr: false });
const GradeCalculatorTool = dynamic(() => import('@/tools/education/grade-calculator'), { ssr: false });
const CitationGeneratorTool = dynamic(() => import('@/tools/education/citation-generator'), { ssr: false });
const FlashcardMakerTool = dynamic(() => import('@/tools/education/flashcard-maker'), { ssr: false });
const PomodoroTool = dynamic(() => import('@/tools/education/pomodoro'), { ssr: false });
const WordCloudTool = dynamic(() => import('@/tools/education/word-cloud'), { ssr: false });
const PeriodicTableTool = dynamic(() => import('@/tools/education/periodic-table'), { ssr: false });
const StudyScheduleTool = dynamic(() => import('@/tools/education/study-schedule'), { ssr: false });
const GraphMakerTool = dynamic(() => import('@/tools/education/graph-maker'), { ssr: false });

// Audio & Video tools
const AudioConverterTool = dynamic(() => import('@/tools/audio-video/audio-converter'), { ssr: false });
const VideoConverterTool = dynamic(() => import('@/tools/audio-video/video-converter'), { ssr: false });
const AudioTrimmerTool = dynamic(() => import('@/tools/audio-video/audio-trimmer'), { ssr: false });
const VideoTrimmerTool = dynamic(() => import('@/tools/audio-video/video-trimmer'), { ssr: false });
const VideoToGifTool = dynamic(() => import('@/tools/audio-video/video-to-gif'), { ssr: false });
const AudioSpeedTool = dynamic(() => import('@/tools/audio-video/audio-speed'), { ssr: false });
const VolumeBoosterTool = dynamic(() => import('@/tools/audio-video/volume-booster'), { ssr: false });
const VoiceRecorderTool = dynamic(() => import('@/tools/audio-video/voice-recorder'), { ssr: false });
const ScreenRecorderTool = dynamic(() => import('@/tools/audio-video/screen-recorder'), { ssr: false });
const ReverseAudioTool = dynamic(() => import('@/tools/audio-video/reverse-audio'), { ssr: false });
const JoinAudioTool = dynamic(() => import('@/tools/audio-video/join-audio'), { ssr: false });

// Tool component map
const toolComponents: Record<string, any> = {
  // Text & Data
  'word-counter': WordCounterTool,
  'lorem-ipsum': LoremIpsumTool,
  'case-converter': CaseConverterTool,
  'json-formatter': JsonFormatterTool,
  'string-generator': StringGeneratorTool,
  'json-csv': JsonToCsvTool,
  'yaml-json': YamlToJsonTool,
  'remove-duplicates': RemoveDuplicatesTool,
  'sort-lines': SortLinesTool,
  'markdown-editor': MarkdownEditorTool,
  'morse-code': MorseCodeTool,
  'hashtag-generator': HashtagGeneratorTool,
  'name-generator': NameGeneratorTool,
  'emoji-remover': EmojiRemoverTool,
  'fake-data': FakeDataTool,

  // Security
  'password-generator': PasswordGeneratorTool,
  'hash-generator': HashGeneratorTool,
  'base64': Base64Tool,
  'url-encoder': UrlEncoderTool,
  'ip-lookup': IpLookupTool,
  'jwt-decoder': JwtDecoderTool,
  'password-strength': PasswordStrengthTool,
  'aes-encrypt': AesEncryptTool,

  // File & Media
  'image-resizer': ImageResizerTool,
  'image-cropper': ImageCropperTool,
  'image-to-base64': ImageToBase64Tool,
  'svg-to-png': SvgToPngTool,
  'image-compressor': ImageCompressorTool,
  'yt-thumbnail': YtThumbnailTool,
  'jpg-png': JpgPngTool,
  'webp-converter': WebpConverterTool,
  'text-to-pdf': TextToPdfTool,
  'merge-pdf': MergePdfTool,
  'split-pdf': SplitPdfTool,
  'merge-text': MergeTextTool,
  'rotate-pdf': RotatePdfTool,
  'pdf-compressor': PdfCompressorTool,
  'certificate-maker': CertificateMakerTool,
  'id-card-maker': IdCardMakerTool,
  'thumbnail-maker': ThumbnailMakerTool,

  // Finance
  'loan-calculator': LoanCalculatorTool,
  'roi-calculator': RoiCalculatorTool,
  'salary-calculator': SalaryCalculatorTool,
  'inflation-calculator': InflationCalculatorTool,
  'gst-calculator': GstCalculatorTool,
  'emi-calculator': EmiCalculatorTool,

  // Math & Science
  'calculator': CalculatorTool,
  'unit-converter': UnitConverterTool,
  'percentage-calculator': PercentageCalculatorTool,
  'days-between': DaysBetweenTool,
  'age-calculator': AgeCalculatorTool,
  'interest-calculator': InterestCalculatorTool,
  'probability': ProbabilityTool,
  'quadratic-solver': QuadraticSolverTool,

  // Web & Dev
  'css-gradient': CssGradientTool,
  'css-shadow': CssShadowTool,
  'html-encoder': HtmlEncoderTool,
  'meta-tag': MetaTagTool,
  'qr-code': QrCodeTool,
  'color-converter': ColorConverterTool,
  'timestamp-converter': TimestampConverterTool,
  'diff-viewer': DiffViewerTool,
  'regex-tester': RegexTesterTool,
  'html-editor': HtmlEditorTool,
  'cron-generator': CronGeneratorTool,
  'sql-formatter': SqlFormatterTool,
  'json-to-code': JsonToCodeTool,

  // Computer Science
  'number-base': NumberBaseTool,
  'truth-table': TruthTableTool,
  'logic-gates': LogicGatesTool,
  'boolean-simplifier': BooleanSimplifierTool,
  'subnet-calculator': SubnetCalculatorTool,
  'ascii-table': AsciiTableTool,
  'big-o': BigOTool,

  // Health
  'bmi-calculator': BmiCalculatorTool,
  'calorie-calculator': CalorieCalculatorTool,
  'body-fat': BodyFatTool,
  'water-intake': WaterIntakeTool,
  'pregnancy-calculator': PregnancyCalculatorTool,
  'pace-calculator': PaceCalculatorTool,

  // Business
  'invoice-generator': InvoiceGeneratorTool,
  'resume-builder': ResumeBuilderTool,
  'receipt-generator': ReceiptGeneratorTool,
  'signature-generator': SignatureGeneratorTool,
  'business-card': BusinessCardTool,
  'policy-generator': PolicyGeneratorTool,

  // Education
  'gpa-calculator': GpaCalculatorTool,
  'grade-calculator': GradeCalculatorTool,
  'citation-generator': CitationGeneratorTool,
  'flashcard-maker': FlashcardMakerTool,
  'pomodoro': PomodoroTool,
  'word-cloud': WordCloudTool,
  'periodic-table': PeriodicTableTool,
  'study-schedule': StudyScheduleTool,
  'graph-maker': GraphMakerTool,

  // Audio & Video
  'audio-converter': AudioConverterTool,
  'video-converter': VideoConverterTool,
  'audio-trimmer': AudioTrimmerTool,
  'video-trimmer': VideoTrimmerTool,
  'video-to-gif': VideoToGifTool,
  'audio-speed': AudioSpeedTool,
  'volume-booster': VolumeBoosterTool,
  'voice-recorder': VoiceRecorderTool,
  'screen-recorder': ScreenRecorderTool,
  'reverse-audio': ReverseAudioTool,
  'join-audio': JoinAudioTool,
};

export default function ToolPage() {
  const params = useParams();
  const toolId = params.tool as string;
  const result = getToolById(toolId);

  if (!result) {
    return (
      <ToolWrapper title="Tool Not Found" description="The requested tool could not be found">
        <p className="text-muted-foreground">Please try another tool from the category page.</p>
      </ToolWrapper>
    );
  }

  const { tool, category } = result;
  const ToolComponent = toolComponents[toolId];

  if (!ToolComponent) {
    return (
      <ToolWrapper title={tool.name} description={tool.description} categoryColor={category.color}>
        <p className="text-muted-foreground">This tool is coming soon.</p>
      </ToolWrapper>
    );
  }

  return (
    <ToolWrapper title={tool.name} description={tool.description} categoryColor={category.color}>
      <ToolComponent />
    </ToolWrapper>
  );
}
